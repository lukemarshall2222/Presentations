// Scenes for section 10: broadcast
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {C, M, MONO, H, Svg, rgba, useS} from '../kit';
import {ErrBlock, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {PCode, pcXY, Stamp, Ledge, Inst, Cells, Cap, Machine, SegLine, ResLine, lerp, txt, useFade} from '../motifs';

const LEMMA = 'proof fn seq_contains_orig_elems_after_push<A>(s: Seq<A>, v: A, x: A)';
const FACT = 's.push(v).contains(x)';

// ---------------------------------------------------------------- F30 A lemma you have to call
export const F30: React.FC = () => {
  const S = useS();
  const s = 24;
  const EY = 510, LY = 960;
  const call = pcXY(100, EY, s, 6, 4);
  const snap = S.on('23.1s') ? S.lin('23.1s', 24) : 0;
  const drop = S.ease('15.0s', 16);
  const cx = 760, cy = lerp(call.y + 60, LY - 56, drop) + snap * snap * 500;
  return (
    <>
      <H color={C.teal}>A lemma you have to call</H>
      <PCode x={100} y={240} w={1100} s={s} lines={[
        {t: LEMMA, m: 'p', at: 0, tw: true},
        {t: '    requires', m: 'p', at: '2.0s'},
        {t: '        s.contains(x),', m: 'p', at: '2.0s'},
        {t: '    ensures', m: 'p', at: '5.0s'},
        {t: `        ${FACT},`, m: 'p', at: '5.0s'},
        {t: '{ … }', m: 'p', at: '5.0s'},
      ]} />
      {/* the row: x in one cell, v pushed on the end */}
      <Cells x={1260} y={300} n={5} cw={90} gap={8} cell={i => i === 4 ? {o: S.on('8.9s') ? S.lin('8.9s', 10) : 0, lift: 0, txt: <span style={txt(28, 700, C.teal, true)}>v</span>, bd: C.teal} : i === 1 ? {txt: <span style={txt(28, 700, C.text, true)}>x</span>, bd: C.gold, bg: rgba(C.gold, S.on('9.9s') ? 0.3 : 0.12)} : {}} />
      {S.on('8.9s') ? <div style={{position: 'absolute', left: 1260 + 4 * 98 + (1 - S.ease('8.9s', 12)) * 160, top: 300, width: 90, height: 72}} /> : null}
      <Cap x={1260} y={420} at="9.9s" s={26} c={C.dim} mono>s.push(v) still contains x</Cap>
      {/* the example */}
      <PCode x={100} y={EY} w={1100} s={s} at="s1" lines={[
        {t: 'proof fn example<A>(s: Seq<A>, v: A, x: A)', m: 'p'},
        {t: '    requires', m: 'p'},
        {t: '        s.contains(x),', m: 'p'},
        {t: '{'},
        {t: '    let t = s.push(v);', m: 'p'},
        {t: '    seq_contains_orig_elems_after_push(s, v, x);', m: 'p', strike: '23.1s', o: S.on('12.8s') && !S.on('23.1s') ? 1 : 0.85, gold: [{a: 4, b: 47, at: '12.8s', out: '15.0s', c: C.teal}]},
        {t: '    assert(t.contains(x));', m: 'p', ok: '21.8s', vout: '23.1s', bad: '24.8s', u: [{a: 11, b: 24, at: '24.8s'}]},
        {t: '}'},
      ]} />
      {/* the fact, on a tether */}
      {S.on('15.0s') && snap < 1 ? (
        <>
          <Svg><path d={`M${call.x + 400},${call.y + call.lh} Q${cx + 120},${(call.y + cy) / 2 + 40} ${cx + 160},${cy}`} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={snap > 0 ? 0 : 1} /></Svg>
          <Inst x={cx} y={cy} t={FACT} s={24} o={S.lin('15.0s', 8) * (1 - snap)} rot={snap * 40} />
          {[['17.0s', 0, 1], ['17.8s', 7, 8], ['18.6s', 19, 20]].map(([k, a, b]) => S.on(k as string) && snap === 0 ? <div key={k as string} style={{position: 'absolute', left: cx + 18 + (a as number) * 14.4, top: cy + 44, width: ((b as number) - (a as number)) * 14.4, height: 4, background: C.text, opacity: S.lin(k as string, 6)}} /> : null)}
        </>
      ) : null}
      <Ledge x={100} y={LY} w={1100} o={S.lin('15.0s', 10)} />
      {S.on('31.1s') ? <div style={{position: 'absolute', left: cx, top: LY - 56, width: 21 * 14.4 + 36, height: 50, borderRadius: 10, border: `2.5px dashed ${C.dim}`, opacity: S.lin('31.1s', 12)}} /> : null}
      <Cap x={cx + 380} y={LY - 48} at="31.1s" s={28} c={C.dim}>always there?</Cap>
      <Illus x={1590} y={960} at="15.0s" />
    </>
  );
};

// ---------------------------------------------------------------- F31 broadcast: a lemma that's always on
export const F31: React.FC = () => {
  const S = useS();
  const s = 24;
  const bc = S.ease('3.0s', 14);
  const s3 = S.on('s3');
  const l1 = pcXY(100, 240, s, 1, 0);
  const mark = S.ease('17.0s', 12);
  const fold = S.on('21.8s') ? S.ease('21.8s', 16) : 0;
  const MX = 100, MY = 240, MW = 1180;
  const mod = [
    {t: 'proof fn example<A>(s: Seq<A>, v: A, x: A)', m: 'p' as const},
    {t: '    requires', m: 'p' as const},
    {t: '        s.contains(x),', m: 'p' as const},
    {t: '{'},
    {t: '    broadcast use seq_contains_orig_elems_after_push;', m: 'p' as const, at: '24.6s', tw: true, out: '43.8s'},
    {t: '    broadcast use vstd::seq_lib::group_seq_properties;', m: 'p' as const, at: '43.8s', row: 4},
    {t: '    let t = s.push(v);', m: 'p' as const, row: 5, gold: [{a: 4, b: 21, at: '34.6s', c: C.dim}]},
    {t: '    assert(t.contains(x));', m: 'p' as const, row: 6, ok: '37.6s', gold: [{a: 11, b: 24, at: '30.4s'}]},
    {t: '}', row: 7},
  ];
  const modH = 12 + 8 * 36 + 12;
  // the wave: a ripple out from the broadcast use line, then across the module
  const wOn = S.on('25.6s') && !S.on('29.8s');
  const wr = S.on('25.6s') ? lerp(0, 380, S.ease('25.6s', S.at('28.1s') - S.at('25.6s'))) + (S.on('28.1s') ? S.ease('28.1s', 30) * 900 : 0) : 0;
  const amp = wOn ? 9 * Math.sin(Math.min(1, (S.f - S.at('25.6s')) / (S.at('29.8s') - S.at('25.6s'))) * Math.PI) : 0;
  const bu = pcXY(0, 0, s, 5, 18);
  const modPanel = (
    <PCode x={0} y={0} w={MW} s={s} lines={mod} h={modH} />
  );
  const tc = pcXY(MX, MY + 36, s, 7, 11);
  const fire = S.on('35.9s') ? S.ease('35.9s', 8) * (1 - S.ease('37.0s', 12)) : 0;
  const stX = lerp(1500, tc.x + 6 * tc.cw, fire), stY = lerp(640, tc.y + 6, fire);
  return (
    <>
      <H color={C.teal}>broadcast: a lemma that's always on</H>
      {/* the lemma, becoming a forall */}
      {!s3 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - S.lin('24.0s', 10)}}>
          <PCode x={100} y={240} w={1240} s={s} lines={[
            {t: ''},
            {t: '    requires', m: 'p'},
            {t: '        s.contains(x),', m: 'p'},
            {t: '    ensures', m: 'p'},
            {t: ''},
            {t: '{ … }', m: 'p'},
          ]} />
          <SegLine x={l1.x} y={l1.y} s={s} segs={[{t: 'broadcast ', col: 0, o: bc, c: C.teal}, {t: LEMMA, col: 10 * bc}]} />
          <SegLine x={l1.x} y={l1.y + 4 * l1.lh} s={s} segs={[{t: '        ', col: 0}, {t: '#[trigger] ', col: 8, o: mark, c: C.gold}, {t: `${FACT},`, col: 8 + 11 * mark}]} />
          {S.on('5.2s') && fold < 1 ? (
            <div style={{position: 'absolute', left: lerp(100, 1300, fold), top: lerp(500, 600, fold), opacity: S.lin('5.2s', 10) * (1 - fold), transform: `scale(${1 - 0.6 * fold})`, transformOrigin: '0 0', padding: '10px 18px', borderRadius: 12, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.1), ...txt(24, 500, C.text, true), whiteSpace: 'pre'}}>
              <span style={{color: M.pf, fontWeight: 700}}>forall</span>|s: Seq&lt;A&gt;, v: A, x: A| s.contains(x) ==&gt; {S.on('17.0s') ? <span style={{color: C.gold, fontWeight: 700}}>{FACT}</span> : FACT}
            </div>
          ) : null}
          <ErrBlock x={100} y={580} w={1240} s={22} kind="warning" at="15.7s" out="17.0s" msg="broadcast functions should have explicit `#[trigger]` or `#![trigger ...]`" src={'broadcast ' + LEMMA} caret={[0, 80]} />
        </div>
      ) : null}
      {/* the stamp the lemma becomes */}
      {S.on('21.8s') && !S.on('40.8s') ? <Stamp x={stX} y={stY} faces={['?.push(?).contains(?)']} s={24} o={S.lin('21.8s', 12)} ink={fire} /> : null}
      <Cap x={1420} y={660} at="22.6s" out="35.9s" s={26} c={C.gold}>waiting</Cap>
      {/* the module */}
      {s3 ? (
        <div style={{position: 'absolute', left: MX, top: MY, width: MW, opacity: S.lin('s3', 10)}}>
          <div style={{height: 36, ...txt(22, 700, C.dim, true), lineHeight: '36px', paddingLeft: 18}}>module</div>
          <div style={{position: 'absolute', left: 0, top: 36, width: MW, height: modH}}>{modPanel}</div>
          {wOn ? (
            <div style={{position: 'absolute', left: 0, top: 36, width: MW, height: modH, clipPath: `circle(${wr}px at ${bu.x}px ${bu.y + 18}px)`}}>
              <Fx x={0} y={0} w={MW} h={modH} effects={[wave({amplitude: amp, wavelength: 180, phase: S.f * 0.35, direction: 'horizontal'})]}>{modPanel}</Fx>
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on('34.6s') ? <Svg><path d={`M${tc.x + 3},${tc.y + 4} q-60,-20 -40,-60`} fill="none" stroke={C.dim} strokeWidth={2} strokeDasharray="4 6" /><text x={tc.x + 420} y={tc.y - 10} fontFamily={MONO} fontSize={24} fill={C.dim}>t = s.push(v)</text></Svg> : null}
      {S.on('36.2s') ? <Inst x={lerp(tc.x, 140, S.ease('36.2s', 14))} y={lerp(tc.y + 40, 904, S.ease('36.2s', 14))} t={FACT} s={24} /> : null}
      <Ledge x={100} y={960} w={1100} o={S.lin('35.9s', 10)} />
      <ResLine x={MX} y={MY + 36 + modH + 14} at="43.8s" v={2} e={0} />
      {/* s4: the group */}
      {S.on('40.8s') ? (
        <div style={{position: 'absolute', left: 1330, top: 260, width: 500, opacity: S.lin('40.8s', 10), boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.08), padding: '12px 16px'}}>
          <div style={{...txt(22, 700, C.teal, true), whiteSpace: 'pre'}}>vstd::seq_lib::group_seq_properties</div>
          {[0, 1, 2, 3, 4].map(k => <div key={k} style={{height: 14, width: 300 + (k * 53) % 140, borderRadius: 7, background: rgba(C.text, 0.12), marginTop: 12}} />)}
        </div>
      ) : null}
      {S.on('49.0s') ? (
        <div style={{position: 'absolute', left: 1330, top: 560, display: 'flex', flexDirection: 'column', gap: 12}}>
          {['s.push(v).contains(x)', 't.push(w).contains(y)', 'u.push(a).contains(b)'].map((t, k) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: S.lin('49.0s', 8, k * 4)}}>
              <span style={{width: 14, height: 14, background: C.gold, transform: 'rotate(45deg)', display: 'inline-block'}} />
              <span style={{...txt(24, 500, C.text, true), padding: '4px 10px', borderRadius: 8, background: '#111318', border: `2px solid ${C.gold}`}}>{t}</span>
            </div>
          ))}
        </div>
      ) : null}
      <Illus x={1330} y={760} at="49.0s" t="for example" />
      <Machine x={1640} y={790} s={0.5} at="50.7s" budget={1 - 0.12 * S.ease('50.7s', 10)} />
      <Illus x={1590} y={150} at="25.6s" />
    </>
  );
};
