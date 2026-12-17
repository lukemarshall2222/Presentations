// Scenes for section 12: Strings
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, In, H, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {Msg, At, tx, mn, lerp, clamp01} from '../motifs';

const PAPER = '#f3efe6', INK = '#16181d';
const WORD = 'hello world'.split('');

/** A plain sealed packet: a tape strip across it, no effect. */
const Taped: React.FC<{x: number; y: number; w?: number; o?: number}> = ({x, y, w = 300, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 96, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 12, background: '#2c2448', border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', paddingLeft: 22, ...mn(28, PAPER, 700)}}>"hello world"</div>
    <div style={{position: 'absolute', left: w - 44, top: -10, width: 26, height: 116, background: rgba('#d9c7a0', 0.9), transform: 'rotate(6deg)'}} />
  </div>
);

// ---------------------------------------------------------------- F32 Strings
/** S12-1: a string literal is a shrinkwrapped packet; reveal_strlit unwraps it into eleven chars. */
export const F32: React.FC = () => {
  const S = useS();
  const PX = 1080, PY = 330, PW = 704, PH = 110;
  // shrinkwrap: tightens from "sealed", stays until "unseals", then eases to zero
  const tighten = S.ease('6.1s', 45);
  const loosen = S.ease('13.0s', 20);
  const amount = tighten * (1 - loosen);
  const fxOn = S.on('6.1s') && !S.on('13.0s', 20);
  const open = S.ease('13.0s', 24, 16);
  const ruler = S.ease('9.9s', 16);
  const eleven = S.on('14.8s');
  return (
    <>
      <H color={C.violet}>Strings</H>
      <CodeCard x={100} y={250} w={820} s={24} gut lines={[
        {t: 'let x = "hello world";', m: 'e'},
        {t: 'proof {', m: 'p', at: 's2'},
        {t: '    reveal_strlit("hello world");', m: 'p', at: 's2'},
        {t: '}', m: 'p', at: 's2'},
        {t: 'assert(x@.len() == 11);', m: 'p', at: 's1'},
        {t: 'let val = x.get_char(0);', m: 'e', at: 's3'},
        {t: "assert('h' == val);", m: 'p', at: 's3'},
      ]} hl={[{at: '10.6s', a: 5, b: 5, c: C.red, until: 's2'}, {at: 's2', a: 2, b: 4, c: C.teal, until: '14.8s'}, {at: '18.0s', a: 6, b: 7, until: 's4'}]} />
      <Mark x={560} y={298} s={42} kind="bad" at="10.6s" out="s2" />
      <Mark x={560} y={402} s={42} at="14.8s" />
      <Mark x={560} y={472} s={42} at="18.0s" />
      <Msg at="10.6s" out="s2" x={100} y={420} w={820} s={22} lines={[
        'error: assertion failed',
        '6 |     assert(x@.len() == 11); // FAILS',
        '  |            ^^^^^^^^^^^^^^ assertion failed',
        'verification results:: 1 verified, 1 errors',
      ]} />
      <CodeCard at="s4" x={100} y={570} w={820} s={24} gut lines={[
        {t: 'fn literal_eq() {', m: 'e'},
        {t: '    let x = "hello world";', m: 'e'},
        {t: '    let y = "hello world";', m: 'e'},
        {t: '    assert(x@ == y@);', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '21.8s', a: 4, b: 4, c: C.green}]} />
      <Msg at="21.8s" ok x={100} y={790} w={820} s={22} lines={['verification results:: 6 verified, 0 errors']} />

      {/* the packet and its label */}
      <At at="0.3s" x={PX} y={PY - 56}><div style={mn(26, C.violet, 700)}>x@ : Seq&lt;char&gt;</div></At>
      {open < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('0.3s', 12) * (1 - open)}}>
          <Fx x={PX - 20} y={PY - 20} w={PW + 40} h={PH + 40} effects={fxOn ? [shrinkwrap({amount, displacement: 6 * amount, wrinkleDensity: 0.55, edgeTension: 0.6, highlightIntensity: 0.85, phase: (S.f - S.at('6.1s')) / 90, seed: 4})] : []}>
            <div style={{position: 'absolute', left: 20, top: 20, width: PW, height: PH, boxSizing: 'border-box', borderRadius: 16, background: '#2c2448', border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(48, PAPER, 700)}}>"hello world"</div>
          </Fx>
        </div>
      ) : null}
      {/* the opened packet: eleven cells */}
      {S.on('13.0s', 16) ? WORD.map((ch, i) => {
        const p = S.sp('13.0s', 16 + i * 2);
        const lit = i === 0 && S.on('18.0s');
        return (
          <div key={i} style={{position: 'absolute', left: lerp(PX + PW / 2 - 30, PX + i * 64, clamp01(p)), top: PY + 15, width: 60, height: 80, opacity: clamp01(p * 1.5)}}>
            <div style={{width: 60, height: 80, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${lit ? C.gold : C.violet}`, background: lit ? rgba(C.gold, 0.2) : rgba(C.violet, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(36, lit ? C.gold : C.text, 700), boxShadow: lit ? `0 0 16px ${rgba(C.gold, 0.6)}` : undefined}}>{ch === ' ' ? '␣' : ch}</div>
            <div style={{textAlign: 'center', marginTop: 4, ...mn(22, C.dim, 600)}}>{i}</div>
          </div>
        );
      }) : null}

      {/* the ruler */}
      {S.on('9.9s') ? (
        <div style={{position: 'absolute', left: PX, top: 500, width: PW * ruler, height: 44, overflow: 'hidden', opacity: S.lin('9.9s', 8)}}>
          <div style={{position: 'relative', width: PW, height: 44, borderRadius: 4, background: '#d9c7a0'}}>
            {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: Math.min(PW - 3, i * 64), top: 0, width: 3, height: i % 5 === 0 ? 26 : 16, background: INK}} />)}
          </div>
        </div>
      ) : null}
      {S.on('9.9s', 16) ? (
        <div style={{position: 'absolute', left: PX + PW - 120, top: 560, width: 120, height: 60, borderRadius: 10, border: `3px solid ${eleven ? C.green : C.amber}`, background: '#0b0c10', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, eleven ? C.green : C.amber, 800), opacity: S.lin('9.9s', 8, 16)}}>{eleven ? '11' : '?'}</div>
      ) : null}
      <At at="9.9s" d={16} x={PX} y={572}><div style={tx(26, 700, C.dim)}>len</div></At>
      {/* get_char(0) */}
      <At at="18.0s" x={PX + 160} y={572}><div style={mn(26, C.gold, 700)}>x.get_char(0) == 'h'</div></At>

      {/* two equal literals, both sealed */}
      {S.on('19.2s') ? (
        <>
          <Taped x={PX} y={720} o={S.lin('19.2s', 10)} />
          <div style={{position: 'absolute', left: PX + 300, top: 740, width: 104, textAlign: 'center', ...mn(44, S.on('21.8s') ? C.green : C.text, 800), opacity: S.lin('19.2s', 10, 6)}}>==</div>
          <Taped x={PX + 404} y={720} o={S.lin('19.2s', 10, 10)} />
        </>
      ) : null}
      <Mark x={PX + 325} y={830} s={54} at="21.8s" />
      <At at="6.1s" x={1600} y={975}><Illus x={0} y={0} /></At>
    </>
  );
};
