// Scenes for section 8: default_ensures
import React from 'react';
import {C, M, In, H, rgba, useS} from '../kit';
import {Mark} from '../verus';
import {Illus} from '../fx';
import {At, Cap, tx, mn, lerp, clamp01} from '../motifs';

/** The default body with its default_ensures tag stapled to it. */
const BodyTag: React.FC<{x: number; y: number; o?: number; tagO?: number; glow?: number}> = ({x, y, o = 1, tagO = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <div style={{width: 300, padding: '12px 18px', boxSizing: 'border-box', borderRadius: 10, background: '#111318', border: `2px solid ${C.blue}`, ...mn(26, C.text, 600)}}>{'{ input / 2 }'}</div>
    <div style={{opacity: tagO, position: 'relative', marginTop: 16, display: 'inline-block', padding: '8px 14px', borderRadius: 8, border: `3px dashed ${C.teal}`, background: rgba(C.teal, 0.1 + 0.25 * glow), boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(C.teal, 0.8)}` : undefined, ...mn(22, C.text, 600)}}>
      <div style={{color: C.teal, fontWeight: 700}}>default_ensures</div><div>output == input / 2</div>
      {/* the staple */}
      <div style={{position: 'absolute', left: 40, top: -26, width: 10, height: 34, border: `3px solid #c9ced8`, borderRadius: 3, boxSizing: 'border-box'}} />
    </div>
  </div>
);

// ---------------------------------------------------------------- F22 default_ensures
/** S8-1: the default_ensures rider is stapled to the default body and travels only with it. */export const F22: React.FC = () => {
  const S = useS();
  const toDef = S.ease('s1', 24);
  const back = S.ease('19.4s', 24);
  const solidLit = S.on('9.0s') && !S.on('s1');
  const tagLit = S.on('14.9s') && !S.on('s1') ? 1 : S.on('s3') && !S.on('s4') ? 1 : 0;
  const pulse = S.on('38.1s') ? Math.sin(clamp01((S.f - S.at('38.1s')) / 14) * Math.PI) : 0;
  const rows = [
    {k: 's2', t: 'generic caller (H: Reducer)', v: [true, false, false]},
    {k: 's3', t: 'caller with a DefaultReducer', v: [true, true, false]},
    {k: 's4', t: 'caller with a ThirdReducer', v: [true, false, true]},
  ];
  return (
    <>
      <H color={C.teal}>default_ensures</H>
      {/* the trait */}
      <In at={0} x={100} y={250} w={800}>
        <div style={{borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`, padding: '16px 22px', height: 330, boxSizing: 'border-box'}}>
          <div style={mn(26, C.text, 600)}>trait Reducer {'{'}</div>
          <div style={mn(24, C.text, 600)}>  fn halve(&amp;self, input: u64) -&gt; (output: u64)</div>
          <div style={{...mn(24, C.text, 600), padding: '4px 8px', borderRadius: 6, background: solidLit ? rgba(C.gold, 0.2) : 'transparent', display: 'inline-block'}}>    <span style={{color: M.pf, fontWeight: 700}}>ensures</span> output &lt;= input,</div>
        </div>
      </In>
      {S.on('1.9s') ? <BodyTag x={160} y={410} o={S.lin('1.9s', 10)} tagO={S.lin('6.9s', 10)} glow={tagLit && !S.on('s1') ? 1 : 0} /> : null}
      {/* the two impls */}
      <In at="s1" x={1000} y={250} w={400}>
        <div style={{height: 330, borderRadius: 16, background: C.panel, border: `2px solid ${C.blue}`, padding: 16, boxSizing: 'border-box'}}>
          <div style={mn(26, C.blue, 700)}>DefaultReducer</div>
          <div style={{...tx(24, 600, C.dim), marginTop: 4}}>uses the default</div>
        </div>
      </In>
      {S.on('s1') ? <BodyTag x={lerp(160, 1020, toDef)} y={lerp(410, 360, toDef)} glow={Math.max(tagLit && S.on('s3') ? 1 : 0, pulse)} /> : null}
      <In at="19.4s" x={1440} y={250} w={380}>
        <div style={{height: 330, borderRadius: 16, background: C.panel, border: `2px solid ${C.blue}`, padding: 16, boxSizing: 'border-box'}}>
          <div style={mn(26, C.blue, 700)}>ThirdReducer</div>
          <div style={{...tx(24, 600, C.dim), marginTop: 4}}>overrides</div>
          <div style={{...mn(22, C.text, 600), marginTop: 18, lineHeight: 1.45}}>{'fn halve(…)\n  '}<span style={{color: M.pf, fontWeight: 700}}>ensures</span>{' output\n    == input / 3,\n{ input / 3 }'}</div>
        </div>
      </In>
      {/* a copy of the default body slides out of ThirdReducer and back to the trait */}
      {S.on('19.4s') && back < 1 ? <BodyTag x={lerp(1460, 160, back)} y={lerp(380, 410, back)} o={(1 - back) * 0.7} /> : null}
      <At at="1.9s" x={100} y={985}><Illus x={0} y={0} /></At>
      {/* the result table */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 200, top: 650, width: 1520, opacity: S.lin('s2', 10)}}>
          <div style={{display: 'flex', ...tx(24, 700, C.dim), paddingBottom: 10, borderBottom: `2px solid ${C.line}`}}>
            <div style={{width: 520}} />
            {['r <= x', 'r == x / 2', 'r == x / 3'].map(h => <div key={h} style={{width: 330, textAlign: 'center', ...mn(28, C.text, 700)}}>{h}</div>)}
          </div>
          {rows.map(r => S.on(r.k) ? (
            <div key={r.k} style={{display: 'flex', alignItems: 'center', height: 76, borderBottom: `1px solid ${C.line}`, opacity: S.lin(r.k, 10)}}>
              <div style={{width: 520, ...tx(28, 700, C.text)}}>{r.t}</div>
              {r.v.map((v, i) => (
                <div key={i} style={{width: 330, display: 'flex', justifyContent: 'center'}}>
                  {v ? <svg width={46} height={46}><circle cx={23} cy={23} r={20} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={3} /><path d="M12,24 L20,32 L34,15" fill="none" stroke={C.green} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
                    : <div style={{...tx(30, 700, C.dim)}}>—</div>}
                </div>
              ))}
            </div>
          ) : null)}
        </div>
      ) : null}
      <Cap at="38.1s" y={950} s={28} c={C.gold}>the default promises more, only to callers who know they're getting it</Cap>
    </>
  );
};
