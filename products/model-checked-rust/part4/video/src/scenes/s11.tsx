// Scenes for section 11: Outro (S11-1 a track sheet filled in row by row; a contract card covering a call).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {CodeCard, paintRust} from '../kani';
import {Illus} from '../fx';
import {Transport, LockIcon, mix} from '../motifs';

type K = string | number;
const INK = '#2a2d35', PENCIL = '#5d6472', RULE = '#c9c2b2';

/** Text that writes itself in, character by character, from a key. */
const Writes: React.FC<{t: string; at: K; d?: number; cps?: number}> = ({t, at, d = 0, cps = 1.6}) => {
  const S = useS();
  const n = S.on(at, d) ? Math.round(t.length * S.lin(at, Math.max(8, t.length * cps), d)) : 0;
  return <>{t.slice(0, n)}</>;
};

export const F30: React.FC = () => {
  const S = useS();
  const lit = (k: string) => (S.on(k) ? S.ease(k, 10) : 0);
  // s5: the sheet slides away, the transport comes down to the middle, and the title sets under it
  const end = S.on('s5') ? S.ease('s5', 18) : 0;
  const sc = mix(0.8, 1.3, end);
  const TW = (3 * 150 + 2 * 60) * sc;
  const TX = 960 - TW / 2, TY = mix(120, 300, end);
  const B = 150 * sc, gap = 60 * sc;
  // the track sheet
  const SX = 100, SY = 290, SW = 1120;
  const sheetIn = S.on('s1') ? S.ease('s1', 16) : 0;
  const sheetO = sheetIn * (1 - end);
  const R1 = SY + 60, R2 = SY + 330, R3 = SY + 500, RE = SY + 690;
  const row = (y: number, h: number, name: string, col: string, at: K) => (
    <div style={{position: 'absolute', left: 0, top: y - SY, width: SW, height: h, borderTop: `2px solid ${RULE}`}}>
      <div style={{position: 'absolute', left: 24, top: 18, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: col, opacity: S.on(at) ? S.lin(at, 8) : 0.25}}>{name}</div>
    </div>
  );
  const note = (k: string, t: string, i: number) => S.on(k) ? (
    <div key={k} style={{position: 'absolute', left: 324 + (i % 2) * 330, top: R1 - SY + 152 + Math.floor(i / 2) * 50, fontFamily: FONT, fontStyle: 'italic', fontSize: 26, fontWeight: 600, color: PENCIL, opacity: S.lin(k, 8), whiteSpace: 'nowrap'}}>
      <span style={{color: '#b0483f'}}>✎ </span>{t}
    </div>
  ) : null;
  // s4: ratio's contract stands in for the call
  const over = S.on('37.36s') ? S.ease('37.36s', 18) : 0;
  const shut = S.on('42.88s') ? S.ease('42.88s', 14) : 0;
  const rightO = 1 - end;
  const CALL = {x: 1260 + 2 + 24 * 0.8 + 4 * 24 * 0.6, y: 560 + 2 + 12 + 34.8, w: 11 * 24 * 0.6};
  const words = [['Write', C.red, 's5'], ['Measure', C.gold, '45.20s'], ['Replay', C.green, '45.84s']] as const;
  return (
    <>
      <div style={{position: 'absolute', left: TX, top: TY}}><Transport x={0} y={0} sc={sc} w={lit('0.88s')} m={lit('1.68s')} r={lit('2.48s')} /></div>
      {words.map(([t, c, k], i) => S.on(k) ? (
        <div key={t} style={{position: 'absolute', left: TX + i * (B + gap) + B / 2 - 200, width: 400, top: TY + B + 40, textAlign: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: c, opacity: S.lin(k, 10), transform: `translateY(${(1 - S.ease(k, 12)) * 20}px)`}}>{t}</div>
      ) : null)}

      {/* the track sheet */}
      {sheetO > 0 ? (
        <div style={{position: 'absolute', left: SX - 1400 * end, top: SY, width: SW, height: RE - SY, opacity: sheetO, transform: `translateY(${(1 - sheetIn) * 30}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#f3efe6', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 3, color: INK}}>TRACK SHEET</div>
          <div style={{position: 'absolute', left: 300, top: 60, width: 2, height: RE - SY - 60, background: RULE}} />
          {row(R1, R2 - R1, 'Write', '#c0392b', '4.88s')}
          {row(R2, R3 - R2, 'Measure', '#a86f10', '21.20s')}
          {row(R3, RE - R3, 'Replay', '#1e8a55', '29.04s')}
          {/* row 1 */}
          <div style={{position: 'absolute', left: 324, top: R1 - SY + 22, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: INK, whiteSpace: 'pre'}}><Writes t="autoharness: x = any(); f(x)" at="4.88s" /></div>
          {S.on('4.88s', 30) ? (
            <div style={{position: 'absolute', left: 324, top: R1 - SY + 92, padding: '8px 16px', borderRadius: 8, background: '#16181d', fontFamily: MONO, fontSize: 24, color: '#c9ced8', whiteSpace: 'pre', opacity: S.lin('4.88s', 10, 30)}}>
              | sizes | estimate_size | <span style={{color: C.red, fontWeight: 700}}>Failure</span> |
            </div>
          ) : null}
          {note('14.32s', 'one instantiation', 0)}
          {note('15.60s', 'no shared arguments', 1)}
          {note('16.80s', 'bounded sizes', 2)}
          {note('19.04s', 'loop bound of 20', 3)}
          {/* row 2 */}
          <div style={{position: 'absolute', left: 324, top: R2 - SY + 22, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: INK, whiteSpace: 'pre'}}><Writes t="--coverage" at="21.20s" /></div>
          {S.on('21.20s', 24) ? (
            <div style={{position: 'absolute', left: 324, top: R2 - SY + 84, padding: '8px 16px', borderRadius: 8, background: '#16181d', fontFamily: MONO, fontSize: 26, color: C.text, whiteSpace: 'pre', opacity: S.lin('21.20s', 10, 24)}}>
              <span style={{color: '#d6a8e8'}}>return </span><span style={{color: C.amber, fontWeight: 800}}>9</span><span style={{color: C.text}}>;  </span><span style={{color: C.amber, fontWeight: 700}}>UNCOVERED</span>
            </div>
          ) : null}
          {/* row 3 */}
          <div style={{position: 'absolute', left: 324, top: R3 - SY + 22, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: INK, whiteSpace: 'pre'}}><Writes t="concrete playback" at="29.04s" /></div>
          {S.on('29.04s', 24) ? (
            <div style={{position: 'absolute', left: 324, top: R3 - SY + 80, padding: '8px 16px', borderRadius: 8, background: '#16181d', fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre', opacity: S.lin('29.04s', 10, 24)}}>
              <div style={{color: C.red}}>{'// 1023'}</div>
              <div style={{color: C.text}}>{paintRust('vec![255, 3, 0, 0],', 'v')}</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {sheetO > 0 ? <div style={{opacity: sheetO}}><Illus x={SX} y={SY - 46} /></div> : null}

      {/* ratio's contract stands in for the call */}
      {S.on('35.44s') ? (
        <div style={{opacity: rightO}}>
          <CodeCard x={1260} y={300} w={560} s={24} at="35.44s" from="right" border={C.violet} gut lines={[
            {t: '#[kani::requires(d != 0)]', m: 'k'}, {t: '#[kani::ensures(|r: &u32| *r <= n)]', m: 'k'}, {t: 'pub fn ratio(n: u32, d: u32) -> u32', m: 'c'},
          ]} />
        </div>
      ) : null}
      {S.on('37.36s') ? (
        <div style={{opacity: rightO}}>
          <CodeCard x={1260} y={560} w={560} s={24} at="37.36s" lines={['fn caller(n: u32, d: u32) -> u32 {', '    ratio(n, d)', '}']} />
          <Illus x={1660} y={520} t="for example" />
          {/* the body behind the call, which stays closed */}
          <div style={{position: 'absolute', left: 1260, top: 760, width: 560, height: 150, boxSizing: 'border-box', borderRadius: 14, border: `2px dashed ${C.slate}`, background: '#111318', overflow: 'hidden', opacity: S.lin('37.36s', 10, 10)}}>
            <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre', lineHeight: 1.45}}>
              <div style={{color: C.text}}>{paintRust('{', 'b1')}</div>
              <div style={{color: C.text}}>{paintRust('    n / d', 'b2')}</div>
              <div style={{color: C.text}}>{paintRust('}', 'b3')}</div>
            </div>
            <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 150 * shut, background: 'repeating-linear-gradient(0deg, #2f3540 0 18px, #262b35 18px 22px)', borderBottom: shut > 0 ? `3px solid ${C.slate}` : undefined}} />
            {shut > 0.6 ? <div style={{position: 'absolute', left: 0, width: '100%', top: 54, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin('42.88s', 8, 10)}}>ratio's body: not looked inside</div> : null}
          </div>
          <div style={{position: 'absolute', left: 1262, top: 724, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: S.lin('37.36s', 10, 10)}}>ratio's body</div>
        </div>
      ) : null}
      {over > 0 ? (
        <div style={{position: 'absolute', left: mix(1300, CALL.x - 10, over), top: mix(420, CALL.y - 4, over), width: mix(480, CALL.w + 20, over), height: mix(60, 36, over), boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${C.violet}`, background: '#2a2440', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, over * 2) * rightO}}>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.violet, whiteSpace: 'nowrap'}}>contract</span>
        </div>
      ) : null}
      {shut > 0 ? <div style={{position: 'absolute', left: 1770, top: 770, width: 34, height: 40, opacity: shut * rightO}}><LockIcon s={30} c={C.slate} /></div> : null}
    </>
  );
};
void rgba;
