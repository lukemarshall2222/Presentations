// Chapter 3: The examples become tests (S0301, S0302, S0303).
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {scanlines} from '@remotion/effects/scanlines';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean, paintRust} from '../lean';
import {Fx, Illus, Lab, Listing, Rail, Tabs, listingLineY, colX, lerp, clamp01} from '../motifs';
import {RS_DOUBLED, RS_TEST_DOUBLED, RS_SCALE, RS_TEST_SCALE, GUARD} from '../code';
import {DOUBLED_ASSERTS, SCALE_OK, WRONG, RIGHT} from '../values';

// ================================================================ S0301 Every documented example
export const S0301: React.FC = () => {
  const S = useS();
  const rep = S.ease('every', 36, 10);
  const s = 19;
  const top = RS_DOUBLED + '\n\n' + RS_TEST_DOUBLED;      // 6 + 1 + 7 lines
  const bot = RS_SCALE + '\n\n' + RS_TEST_SCALE;          // 4 + 1 + 5 lines
  const lines = top.split('\n');
  const assertIdx = lines.map((l, i) => (l.trim().startsWith('assert!') ? i : -1)).filter(i => i >= 0);
  must(assertIdx.length === DOUBLED_ASSERTS.length, 'five asserts');
  // each assert line lands as a tiled copy folds into it
  const landAt = (k: number) => S.at('test', 6 + k * 9);
  const showTop = (i: number) => {
    if (i <= 5) return S.lin('fn', 10);
    if (assertIdx.includes(i)) return S.lin(landAt(assertIdx.indexOf(i)), 8);
    return S.lin('test', 8);
  };
  const scaleCol = 'move |x| x * y';
  const bi = bot.split('\n').findIndex(l => l.includes(scaleCol));
  const bx = colX(760, s, bot.split('\n')[bi].indexOf(scaleCol));
  const BY = 706;
  return (
    <>
      <Tabs lit={1} />
      <H at={0}>Every documented example</H>
      {/* a page of the Rust documentation of Result::map (illustration) */}
      <In at="every" x={100} y={262} w={600}>
        <div style={{width: 600, height: 560, boxSizing: 'border-box', borderRadius: 16, background: '#f3f1ea', padding: '22px 28px', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: '#1d2433'}}>pub fn map&lt;U, F&gt;(self, op: F)</div>
          <div style={{fontFamily: FONT, fontSize: 22, color: '#4a5570', marginTop: 8}}>Maps a Result&lt;T, E&gt; to Result&lt;U, E&gt; …</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#1d2433', marginTop: 18}}>Examples</div>
        </div>
      </In>
      {/* one example block, repeated by tile() into one copy per documented input */}
      {S.on('every') ? (
        <div style={{position: 'absolute', left: 128, top: 430, width: 544, height: lerp(84, 380, rep), overflow: 'hidden'}}>
          <Fx x={0} y={0} w={544} h={380} effects={[tile({horizontal: false, vertical: true})]}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 544, height: 76, boxSizing: 'border-box', borderRadius: 10, background: '#e4e1d6', border: '2px solid #c9c4b5'}} />
          </Fx>
          {DOUBLED_ASSERTS.map((a, k) => (rep * 380 > k * 76 + 30 ? (
            <div key={k} style={{position: 'absolute', left: 18, top: k * 76 + 20, fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: '#1d2433', opacity: 1 - 0.65 * S.lin(landAt(k), 8)}}>doubled({a.input}) ⇒ {a.out}</div>
          ) : null))}
        </div>
      ) : null}
      <In at="every" d={20} x={110} y={835}><Illus t="illustration" rel /></In>
      <In at="two" x={100} y={890} w={620}><T s={25} c={C.dim} w={600}>a <span style={{color: C.text}}>pub fn</span> that computes,<br />a <span style={{color: C.text, fontFamily: monoStack(MONO)}}>#[verify::test]</span> that asserts the results</T></In>
      {S.on('fn') ? <Listing x={760} y={262} w={860} code={top} s={s} lang="rust" title="tests/src/results.rs" show={showTop}
        hl={[{at: 'fn', a: 1, b: 6, c: C.blue, until: 'test'}, {at: 'test', a: 8, b: 14, c: C.green, until: 'doubled'}]} /> : null}
      {/* each copy folds into its assert line */}
      {DOUBLED_ASSERTS.map((a, k) => {
        const t0 = landAt(k) - 10;
        if (S.f < t0 || S.f > t0 + 18) return null;
        const p = S.lin(t0, 16);
        const ly = listingLineY(262, s, assertIdx[k]);
        return <div key={k} style={{position: 'absolute', left: lerp(146, 820, p), top: lerp(450 + k * 76, ly, p), width: lerp(500, 600, p), height: 26, borderRadius: 6, background: rgba(C.gold, 0.35 * (1 - p)), border: `2px solid ${rgba(C.gold, 0.8 * (1 - p))}`}} />;
      })}
      {S.on('scale') ? <Listing x={760} y={BY} w={860} code={bot} s={s} lang="rust" show={() => S.lin('scale', 10)} /> : null}
      {S.on('scale', 14) ? <div style={{position: 'absolute', left: bx - 4, top: listingLineY(BY, s, bi, false) - 2, width: colX(0, s, scaleCol.length) - colX(0, s, 0) + 8, height: s * 1.4 + 4, borderRadius: 6, border: `3px solid ${C.gold}`, opacity: S.lin('scale', 8, 14)}} /> : null}
      <Rail before={7} />
    </>
  );
};

// ---------------------------------------------------------------- a terminal window, drawn under scanlines
const Term: React.FC<{x: number; y: number; w: number; h: number; title: string; lines: React.ReactNode[]; off: number; tick?: number; bad?: number}> = ({x, y, w, h, title, lines, off, tick = 0, bad = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <Fx x={0} y={0} w={w} h={h} effects={[scanlines({amount: 0.32, spacing: 4, thickness: 1.5, offset: off})]}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 16, background: '#05080f', border: `2px solid ${bad > 0 ? rgba(C.red, 0.4 + 0.5 * bad) : rgba(C.line, 1)}`}}>
        <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, padding: '8px 16px', borderBottom: `1px solid ${rgba(C.line, 0.9)}`, display: 'flex', gap: 8, alignItems: 'center'}}>
          {[C.red, C.amber, C.green].map(c => <span key={c} style={{width: 12, height: 12, borderRadius: 99, background: rgba(c, 0.8), display: 'inline-block'}} />)}<span style={{marginLeft: 8}}>{title}</span>
        </div>
        <div style={{padding: '14px 18px', fontFamily: monoStack(MONO), fontSize: 21, lineHeight: '32px', color: '#c9f5d7', whiteSpace: 'pre'}}>{lines}</div>
      </div>
    </Fx>
    {tick > 0 ? <div style={{position: 'absolute', right: 18, bottom: 14, fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.green, opacity: tick, transform: `scale(${0.6 + 0.4 * tick})`}}>✓</div> : null}
  </div>
);

// ================================================================ S0302 Checked twice
export const S0302: React.FC = () => {
  const S = useS();
  const off = S.f * 0.6;
  const assertLine = 'assert!(matches!(scale(Ok(3), 5), Ok(15)));';
  const dup = S.ease('twice', 18, 14);
  const guardChars = Math.round(GUARD.length * S.lin('guard', 26));
  const ev = S.lin('eval', 10);
  must(SCALE_OK === 'Ok(15)', 'scale ok');
  const LX = 100, RX2 = 860, TY = 430, TW = 720, TH = 330;
  const leftLines = [
    <span key="a" style={{color: C.dim}}>$ make cargo-test</span>, '\n',
    <span key="b">running 1 test</span>, '\n',
    <span key="c">test tests::results ... </span>, S.on('rust', 30) ? <span key="d" style={{color: C.green, fontWeight: 800}}>ok</span> : null, '\n',
    S.on('rust', 30) ? <span key="e">test result: <span style={{color: C.green, fontWeight: 800}}>ok</span>. 1 passed</span> : null,
  ];
  const rightLines = [
    <span key="a" style={{color: C.dim}}>-- generated Results.lean</span>, '\n',
    <span key="b">{paintLean('def test_scale : Result Unit := do …')}</span>, '\n',
    <span key="c" style={{background: ev > 0 ? rgba(C.green, 0.18 * ev) : undefined, borderRadius: 4}}>{paintLean(GUARD.slice(0, guardChars))}</span>, '\n',
    S.on('eval', 12) ? <span key="d" style={{color: C.green, fontWeight: 800}}>build: guards evaluated, all reduce to ()</span> : null,
  ];
  return (
    <>
      <Tabs lit={1} />
      <H at={0}>Checked twice</H>
      <In at="twice" x={0} y={262} w={1560}>
        <div style={{textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre', opacity: 1 - 0.5 * dup}}>{paintRust(assertLine)}</div>
      </In>
      {S.on('twice', 14) ? (
        <Svg>
          <Arrow x1={760} y1={316} x2={LX + TW / 2} y2={TY - 10} at="twice" d={14} color={P.rust} w={4} bend={30} />
          <Arrow x1={820} y1={316} x2={RX2 + TW / 2} y2={TY - 10} at="twice" d={20} color={C.teal} w={4} bend={-30} />
        </Svg>
      ) : null}
      {S.on('rust') ? <In at="rust" x={0} y={0} from="fade"><Term x={LX} y={TY} w={TW} h={TH} title="Rust · #[cfg(test)]" lines={leftLines} off={off} tick={S.lin('rust', 10, 40)} /></In> : null}
      {S.on('lean') ? <In at="lean" x={0} y={0} from="fade"><Term x={RX2} y={TY} w={TW} h={TH} title="Lean · lake build" lines={rightLines} off={off} tick={S.lin('eval', 10, 26)} /></In> : null}
      <In at="lean" d={6} x={RX2} y={TY + TH + 16}><span style={{fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: P.rust}}>#[verify::test]</span><span style={{fontFamily: FONT, fontSize: 22, color: C.dim, fontWeight: 600}}>  ⇒  Aeneas adds a #guard</span></In>
      <In at="rust" d={40} x={LX} y={TY + TH + 14}><Illus t="illustration: test output" rel /></In>
      <In at="only" x={100} y={830} w={1500}><T s={26} c={C.dim} w={600}>Asserts may use only operations that have models.</T></In>
      <In at="gen" x={100} y={890}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.text, background: P.panel, border: `2px solid ${rgba(C.line, 0.9)}`, borderRadius: 12, padding: '6px 16px', display: 'inline-block'}}><span style={{color: C.dim}}>$ </span>make test-results.rs</div>
      </In>
      <Rail before={7} add={[{k: 'vtest', at: 'lean', d: 12, py: 880, px: 1060}]} />
    </>
  );
};

// ================================================================ S0303 Pause: a wrong model
export const S0303: React.FC = () => {
  const S = useS();
  const g = S.gaps[0];
  const ringEnd = g ? Math.round((g.at + 0.2 + g.d) * S.fps) + 10 : 0;
  const after = S.f > ringEnd;
  const shake = S.ease('fail', 30);
  must(WRONG === 16 && RIGHT === 15, 'wrong/right');
  const lines = [
    <span key="a" style={{color: C.dim}}>-- lake build: evaluating guards</span>, '\n',
    <span key="b">{paintLean('#guard (test_scale).reducesTo ()')}</span>, '\n',
    <span key="c">scale(Ok(3), 5)  ⇒  expected <span style={{color: C.green, fontWeight: 800}}>Ok({RIGHT})</span>, got Ok(</span>,
    <span key="d" style={{display: 'inline-block', width: 40}} />, <span key="e">)</span>, '\n',
    S.on('fail', 26) ? <span key="f" style={{color: C.red, fontWeight: 800}}>error: build failed</span> : null,
  ];
  const TX = 260, TY = 500, TW = 960, TH = 300;
  // the spacer for the wrong value sits after this prefix on output line 2 (font 21: 12.6 px a character)
  const xText = TX + 20 + 'scale(Ok(3), 5)  ⇒  expected Ok(15), got Ok('.length * 12.6, yText = TY + 42 + 14 + 32 * 2;
  return (
    <>
      <Tabs lit={1} />
      <In at="q" x={100} y={170} w={1380}>
        <div style={{borderRadius: 22, border: `3px solid ${rgba(C.amber, 0.8)}`, background: rgba(C.amber, 0.08), padding: '26px 34px'}}>
          <T s={30} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>A wrong model</T>
          <T s={40} w={700} style={{marginTop: 12}}>Suppose the model returned <span style={{color: C.red}}>{WRONG}</span> where Rust gives <span style={{color: C.green}}>{RIGHT}</span> for <span style={{fontFamily: monoStack(MONO), fontSize: 36}}>scale(Ok(3), 5)</span>. When would anyone notice?</T>
        </div>
      </In>
      <Ring x={1460} y={640} />
      {after ? (
        <>
          <In at="build" x={0} y={0} from="fade"><Term x={TX} y={TY} w={TW} h={TH} title="Lean · lake build" lines={lines} off={S.f * 0.6} bad={S.lin('fail', 10, 26)} /></In>
          {/* the wrong value, shaken apart by noiseDisplacement */}
          {S.on('build', 10) ? (
            <div style={{position: 'absolute', left: xText - 30, top: yText - 34, width: 110, height: 100}}>
              <Fx x={0} y={0} w={110} h={100} effects={[noiseDisplacement({center: [0.5, 0.5], radius: 0.9, strength: 26 * shake, seed: 7, grainSize: 5, passes: 6, feather: 0.3})]}>
                <div style={{position: 'absolute', left: 30, top: 34, fontFamily: monoStack(MONO), fontSize: 21, lineHeight: '32px', fontWeight: 800, color: C.red, opacity: 1 - 0.55 * shake}}>{WRONG}</div>
              </Fx>
            </div>
          ) : null}
          {/* the proofs are never reached */}
          <In at="before" x={TX + TW + 40} y={TY + 110}>
            <div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: rgba(C.dim, 0.7), border: `2px dashed ${rgba(C.dim, 0.5)}`, borderRadius: 12, padding: '10px 18px'}}>Properties.lean</div>
            <T s={22} c={C.dim} w={600} style={{marginTop: 8}}>never reached</T>
          </In>
        </>
      ) : null}
      <Rail before={8} />
    </>
  );
};
function must(c: boolean, w: string) { if (!c) throw new Error('c.tsx: ' + w); }
